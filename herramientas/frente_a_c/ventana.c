/* Una ventana en el Workbench con un botón de GadTools: al pulsarlo escribe "Pulsado"; se acaba al cerrarla */
#include <proto/exec.h>
#include <proto/intuition.h>
#include <proto/gadtools.h>
#include <libraries/gadtools.h>
#include <stdio.h>

int main(void)
{
    struct Screen *pantalla;
    struct Window *ventana = NULL;
    struct Gadget *gadgets = NULL, *g;
    struct NewGadget ng = {0};
    struct IntuiMessage *msg;
    APTR vi = NULL;
    BOOL seguir = TRUE;

    /* GadTools pide la pantalla, su información visual y la fuente antes de crear un gadget */
    if (!(pantalla = LockPubScreen(NULL)))
        return 20;
    if (!(vi = GetVisualInfo(pantalla, TAG_END)))
        goto fin;
    g = CreateContext(&gadgets);
    ng.ng_LeftEdge = pantalla->WBorLeft + 70;
    ng.ng_TopEdge = pantalla->WBorTop + pantalla->Font->ta_YSize + 1 + 20;
    ng.ng_Width = 100;
    ng.ng_Height = 16;
    ng.ng_GadgetText = (UBYTE *)"Pulsa";
    ng.ng_TextAttr = pantalla->Font;
    ng.ng_VisualInfo = vi;
    if (!(g = CreateGadget(BUTTON_KIND, g, &ng, TAG_END)))
        goto fin;

    ventana = OpenWindowTags(NULL,
        WA_Title, (ULONG)"Hola", WA_Width, 240, WA_Height, 80,
        WA_PubScreen, (ULONG)pantalla, WA_Gadgets, (ULONG)gadgets,
        WA_CloseGadget, TRUE, WA_DragBar, TRUE, WA_DepthGadget, TRUE, WA_Activate, TRUE,
        WA_IDCMP, IDCMP_CLOSEWINDOW | IDCMP_REFRESHWINDOW | BUTTONIDCMP,
        TAG_END);
    if (!ventana)
        goto fin;
    GT_RefreshWindow(ventana, NULL);

    while (seguir) {
        WaitPort(ventana->UserPort);
        while ((msg = GT_GetIMsg(ventana->UserPort))) {
            ULONG clase = msg->Class;
            GT_ReplyIMsg(msg);
            if (clase == IDCMP_GADGETUP)
                printf("Pulsado\n");
            else if (clase == IDCMP_CLOSEWINDOW)
                seguir = FALSE;
            else if (clase == IDCMP_REFRESHWINDOW) {
                GT_BeginRefresh(ventana);
                GT_EndRefresh(ventana, TRUE);
            }
        }
    }

fin:
    /* Todo lo que se pidió, se devuelve a mano y en orden */
    if (ventana)
        CloseWindow(ventana);
    FreeGadgets(gadgets);
    FreeVisualInfo(vi);
    UnlockPubScreen(NULL, pantalla);
    return 0;
}
