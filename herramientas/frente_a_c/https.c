/* Baja https://dash.freemem.space/ comprobando el certificado y dice el estado y cuántos bytes trae la página */
#include <proto/exec.h>
#include <proto/socket.h>
#include <proto/amisslmaster.h>
#include <proto/amissl.h>
#include <libraries/amisslmaster.h>
#include <libraries/amissl.h>
#include <amissl/amissl.h>
#include <sys/socket.h>
#include <netinet/in.h>
#include <netdb.h>
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SERVIDOR "dash.freemem.space"

/* OpenSSL necesita más pila que los 4 KB que da el Shell: libnix la cambia antes de main si se enlaza su swapstack */
extern void __stkinit(void);
void *pide_swapstack = (void *)__stkinit;
unsigned long __stack = 65536;
struct Library *SocketBase, *AmiSSLMasterBase, *AmiSSLBase, *AmiSSLExtBase;

int main(void)
{
    const char *peticion = "GET / HTTP/1.0\r\nHost: " SERVIDOR "\r\nConnection: close\r\n\r\n";
    struct hostent *h;
    struct sockaddr_in dir;
    SSL_CTX *ctx = NULL;
    SSL *ssl = NULL;
    char *resp = NULL, *mas, *cuerpo;
    long tam = 0, cabe = 0;
    int sock = -1, n, estado, amissl = 0, codigo = 20;

    if (!(SocketBase = OpenLibrary("bsdsocket.library", 4))) {
        printf("No hay red\n");
        goto fin;
    }
    if (!(AmiSSLMasterBase = OpenLibrary("amisslmaster.library", AMISSLMASTER_MIN_VERSION))
        || OpenAmiSSLTags(AMISSL_CURRENT_VERSION, AmiSSL_UsesOpenSSLStructs, FALSE,
                          AmiSSL_GetAmiSSLBase, (ULONG)&AmiSSLBase, AmiSSL_GetAmiSSLExtBase, (ULONG)&AmiSSLExtBase,
                          AmiSSL_SocketBase, (ULONG)SocketBase, AmiSSL_ErrNoPtr, (ULONG)&errno, TAG_DONE) != 0) {
        printf("No hay AmiSSL\n");
        goto fin;
    }
    amissl = 1;

    /* El nombre, el socket y la conexión, cada paso con su error */
    if (!(h = gethostbyname((STRPTR)SERVIDOR))) {
        printf("No se encuentra el servidor\n");
        goto fin;
    }
    memset(&dir, 0, sizeof dir);
    dir.sin_family = AF_INET;
    dir.sin_port = htons(443);
    memcpy(&dir.sin_addr, h->h_addr, h->h_length);
    if ((sock = socket(AF_INET, SOCK_STREAM, 0)) < 0 || connect(sock, (struct sockaddr *)&dir, sizeof dir) < 0) {
        printf("No se puede conectar\n");
        goto fin;
    }

    /* TLS: los certificados del sistema, el nombre para SNI y que el certificado sea de ese nombre */
    if (!(ctx = SSL_CTX_new(TLS_client_method()))) {
        printf("Error de TLS\n");
        goto fin;
    }
    SSL_CTX_set_default_verify_paths(ctx);
    SSL_CTX_set_verify(ctx, SSL_VERIFY_PEER, NULL);
    if (!(ssl = SSL_new(ctx))) {
        printf("Error de TLS\n");
        goto fin;
    }
    SSL_set_fd(ssl, sock);
    SSL_set_tlsext_host_name(ssl, SERVIDOR);
    SSL_set1_host(ssl, SERVIDOR);
    if (SSL_connect(ssl) != 1 || SSL_write(ssl, peticion, strlen(peticion)) <= 0) {
        printf("Falla el TLS o el certificado\n");
        goto fin;
    }

    /* La respuesta entera en un búfer que crece, hasta que el servidor cierra */
    for (;;) {
        if (cabe - tam < 4096) {
            if (!(mas = realloc(resp, cabe + 16384))) {
                printf("Sin memoria\n");
                goto fin;
            }
            resp = mas;
            cabe += 16384;
        }
        if ((n = SSL_read(ssl, resp + tam, cabe - tam - 1)) <= 0)
            break;
        tam += n;
    }
    resp[tam] = '\0';

    /* La primera línea trae el estado; el cuerpo va tras la primera línea vacía */
    if (sscanf(resp, "HTTP/%*s %d", &estado) != 1 || !(cuerpo = strstr(resp, "\r\n\r\n"))) {
        printf("Respuesta no válida\n");
        goto fin;
    }
    printf("%d: %ld bytes\n", estado, tam - (long)(cuerpo + 4 - resp));
    codigo = 0;

fin:
    if (ssl)
        SSL_free(ssl);
    if (ctx)
        SSL_CTX_free(ctx);
    if (sock >= 0)
        CloseSocket(sock);
    free(resp);
    if (amissl)
        CloseAmiSSL();
    if (AmiSSLMasterBase)
        CloseLibrary(AmiSSLMasterBase);
    if (SocketBase)
        CloseLibrary(SocketBase);
    return codigo;
}
