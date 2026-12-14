/** Índices da ordem exibida para os índices canônicos da questão. */
export function shuffleOptionOrder(count: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** O rascunho v1 armazena a posição visual. Só o índice original identifica a opção. */
export function originalOption(order: readonly number[], position: number | null | undefined) {
  return position == null ? null : (order[position] ?? null);
}
