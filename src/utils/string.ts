export const truncarTxt = (txt: string, limit: number = 30): string => {
    if (txt.length > limit)
        return txt.substring(0, limit) + '...'

    return txt
}

export const codigo = (limit: number = 6) => {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let codigo = '';

    for (let i = 0; i < limit; i++) {
        // Selecciona un índice aleatorio del string de caracteres
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        codigo += caracteres[indiceAleatorio];
    }

    return codigo;
}