export function estatisticasPartida(p){
 const totalSaques=(p.primeiroSaqueDentro||0)+(p.primeiroSaqueFora||0);
 return {
  pctPrimeiroSaque: totalSaques?100*p.primeiroSaqueDentro/totalSaques:0,
  pctPontosPrimeiroSaque: p.primeiroSaqueDentro?100*(p.pontosGanhosPrimeiroSaque||0)/p.primeiroSaqueDentro:0,
  pctBreakPointsSalvos: p.breakPointsEnfrentados?100*(p.breakPointsSalvos||0)/p.breakPointsEnfrentados:0,
  pctBreakPointsConvertidos: p.breakPointsOportunidades?100*(p.breakPointsConvertidos||0)/p.breakPointsOportunidades:0,
  saldoWinnersErros:(p.winners||0)-(p.errosNaoForcados||0),
  pontosTotais:(p.pontosGanhos||0)+(p.pontosPerdidos||0)
 };
}
export function historico(partidas){
 const v=partidas.filter(p=>p.vitoria).length;
 return {jogos:partidas.length,vitorias:v,derrotas:partidas.length-v,pctVitorias:partidas.length?100*v/partidas.length:0,setsGanhos:partidas.reduce((s,p)=>s+(p.setsGanhos||0),0),setsPerdidos:partidas.reduce((s,p)=>s+(p.setsPerdidos||0),0)};
}
