// Página /faturasnap (lib/faturasnap.ts): a ideia em que a pessoa tocou na app escolhe o texto.
import { test } from "node:test";
import assert from "node:assert/strict";
import { GERAL, POR_SETOR, POR_TEMPO, ideiaDe } from "../lib/faturasnap.ts";

// Os códigos que a app envia (FaturaSnap, src/lib/pardus/cartao-da-semana.ts).
const SETORES = [
  "agricultura", "industria", "construcao", "comercio", "restauracao", "alojamento_turismo", "transportes",
  "tecnologia", "imobiliario", "servicos_profissionais", "saude", "educacao", "beleza_bem_estar", "cultura_desporto",
];
const TEMPOS = ["responder_clientes", "marcacoes", "orcamentos", "encomendas_stock", "papelada"];

test("cada setor e cada tarefa da app tem o seu texto", () => {
  for (const s of SETORES) for (const t of ["situacao", "solucao"]) assert.equal(ideiaDe(`${s}_${t}`), POR_SETOR[s] ?? "falta");
  for (const t of TEMPOS) assert.equal(ideiaDe(`tempo_${t}`), POR_TEMPO[t] ?? "falta");
});

test("sem código, ou com um desconhecido, mostra o texto geral", () => {
  for (const c of [undefined, "", "geral_solucao", "prova_1", "tempo_x", "constructor_solucao", ["a", "b"], "<script>"])
    assert.equal(ideiaDe(c), GERAL);
});

test("todas as ideias têm três passos", () => {
  for (const i of [GERAL, ...Object.values(POR_SETOR), ...Object.values(POR_TEMPO)]) assert.equal(i.passos.length, 3);
});
