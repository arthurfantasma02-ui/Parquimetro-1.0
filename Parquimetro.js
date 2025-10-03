class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcularTicket() {
    if (this.valor < 1.00) {
      return "Valor insuficiente (mínimo R$ 1.00)";
    } else if (this.valor >= 3.00) {
      let troco = (this.valor - 3.00).toFixed(2);
      return `Ticket
    Valor Pago: R$ ${this.valor.toFixed(2)}
    Tempo: 120 minutos
    Troco: R$ ${troco}`

    } else if (this.valor >= 1.75) {
      let troco = (this.valor - 1.75).toFixed(2);
      return `Ticket
    Valor Pago: R$ ${this.valor.toFixed(2)}
    Tempo: 1h
    Troco: R$ ${troco}`;

    } else if (this.valor >= 1.00) {
      let troco = (this.valor - 1.00).toFixed(2);
      return `Ticket
    Valor Pago: R$ ${this.valor.toFixed(2)}
    Tempo: 30
    Troco: R$ ${troco}`;
    }
  }
}

const botao = document.getElementById("depositar");
const input = document.getElementById("valor");
const ticket = document.getElementById("ticket");

botao.addEventListener("click", () => {
  let valor = parseFloat(input.value.replace(",", "."));
  let estacionamento = new Parquimetro(valor);
  let mensagem = estacionamento.calcularTicket();
  ticket.textContent = mensagem;
});
