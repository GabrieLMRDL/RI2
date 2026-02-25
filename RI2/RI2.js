function Cliente(nome, telefoneCelular, email, endereco) {
    this.nome = nome;
    this.telefoneCelular = telefoneCelular;
    this.email = email;
    this.endereco = endereco;

    Object.defineProperty(this, 'dadosFormatados', {
        get: function () {
            return `Nome: ${this.nome}
Telefone: ${this.telefoneCelular}
Email: ${this.email}
Endereço: ${this.endereco}`;
        }
    });

    Object.defineProperty(this, {
        value: "GMRDL_RI2_1337_",
    });
}

function ordenarClientesPorNome(clientes) {
    return [...clientes].sort((a, b) =>
        a.nome.localeCompare(b.nome)
    );
}

let cliente1 = new Cliente(
    'Carlos Conrado Heinz',
    '11 999999999',
    'carlos.conrado@app.com',
    'Av. Paulista, 987, São Paulo, SP'
);

let cliente2 = new Cliente(
    'Ana Silva',
    '11 888888888',
    'ana.silva@app.com',
    'Rua das Flores, 123, São Paulo, SP'
);

let cliente3 = new Cliente(
    'Bruno Oliveira',
    '11 777777777',
    'bruno.oliveira@app.com',
    'Avenida Brasil, 456, São Paulo, SP'
);

let clientes = [cliente1, cliente2, cliente3];

let clientesOrdenados = ordenarClientesPorNome(clientes);

clientesOrdenados.forEach(cliente => {
    console.log(cliente.dadosFormatados);
    console.log('----------------------');
});