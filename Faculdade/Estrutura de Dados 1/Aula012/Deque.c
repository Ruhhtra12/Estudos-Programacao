#include <stdio.h>
#include <stdlib.h>

typedef struct no{
    int Dado;
    struct no *Proximo, *Anterior;

}No;

typedef struct{
    No *Inicio, *fim;
    int Tamanho;
}DequeStruct;

DequeStruct * CriarDeque(){
    DequeStruct * d= (DequeStruct *)malloc(sizeof(DequeStruct));
    d->Inicio = NULL;
    d->fim = NULL;
    return  d; 
}
int main()
{DequeStruct *Deque;
*Deque = CriarDeque();
return 0;
}

