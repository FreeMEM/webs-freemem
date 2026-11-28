/* Lee S:Startup-Sequence, guarda sus líneas y las escribe de la última a la primera */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void)
{
    FILE *f;
    char *texto = NULL, *p, *fin;
    char **lineas = NULL, **mas;
    long tam, n = 0, cabe = 0, i;
    int codigo = 10;

    /* El fichero entero en memoria: hay que saber su tamaño y pedir uno más para el 0 del final */
    if (!(f = fopen("S:Startup-Sequence", "rb"))) {
        printf("No se puede leer\n");
        return 10;
    }
    fseek(f, 0, SEEK_END);
    tam = ftell(f);
    fseek(f, 0, SEEK_SET);
    if (tam < 0 || !(texto = malloc(tam + 1)) || fread(texto, 1, tam, f) != (size_t)tam) {
        printf("No se puede leer\n");
        goto salir;
    }
    texto[tam] = '\0';

    /* Una tabla de punteros que crece a mano: cada línea apunta dentro del texto */
    for (p = texto; *p; p = fin + 1) {
        if (n == cabe) {
            cabe = cabe ? cabe * 2 : 64;
            if (!(mas = realloc(lineas, cabe * sizeof *lineas))) {
                printf("Sin memoria\n");
                goto salir;
            }
            lineas = mas;
        }
        lineas[n++] = p;
        if (!(fin = strchr(p, '\n')))
            break;
        *fin = '\0';
    }

    for (i = n - 1; i >= 0; i--)
        printf("%s\n", lineas[i]);
    codigo = 0;

salir:
    fclose(f);
    free(lineas);
    free(texto);
    return codigo;
}
