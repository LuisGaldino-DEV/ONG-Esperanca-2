function maskCPF(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function maskPhone(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
}

function maskCEP(value) {
    return value
        .replace(/\D/g, '')
        .replace(/(\d{5})(\d{1,3})$/, '$1-$2');
}

document.addEventListener("input", e => {
    if (e.target.id === "cpf") e.target.value = maskCPF(e.target.value);
    if (e.target.id === "telefone") e.target.value = maskPhone(e.target.value);
    if (e.target.id === "cep") e.target.value = maskCEP(e.target.value);
});
