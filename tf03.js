// ==========================================
// TRABALHO PRÁTICO - AULA 03 (tf03.js)
// CONCEITOS: OBJETOS, ARRAYS E REFERÊNCIAS
// ==========================================

// 1. Criação do Objeto Principal (Object com Propriedades e Array)
const curso = {
    nome: "Desenvolvimento Web",
    duracao: "6 meses",
    ativo: true,
    modulos: ["HTML/CSS", "JavaScript", "Node.js", "React"]
};

console.log("--- 1. OBJETO PRINCIPAL ---");
console.log(curso);

// 2. Iteração nas propriedades do objeto (for...in)
console.log("\n--- 2. PROPRIEDADES DO OBJETO (for...in) ---");
for (let chave in curso) {
    console.log(`${chave}: ${curso[chave]}`);
}

// 3. Iteração nos itens do array interno (for...of)
console.log("\n--- 3. ITENS DO ARRAY (for...of) ---");
for (let modulo of curso.modulos) {
    console.log(`- Módulo: ${modulo}`);
}

// 4. Exemplo de Cópia por Referência (Apontam para o mesmo lugar na memória)
console.log("\n--- 4. CÓPIA POR REFERÊNCIA ---");
const cursoReferencia = curso;
cursoReferencia.nome = "Desenvolvimento Fullstack"; // Altera o original!

console.log("Original alterado via referência:", curso.nome);

// 5. Comparação entre Tipos de Referência
console.log("\n--- 5. COMPARAÇÃO DE REFERÊNCIA ---");
const outroCurso = { ...curso }; // Cópia de valores (Spread)
console.log("curso === cursoReferencia?", curso === cursoReferencia); // true
console.log("curso === outroCurso?", curso === outroCurso); // false (endereços diferentes)

// 6. Exemplo de Cópia com Spread Operator (Clone real)
console.log("\n--- 6. CÓPIA COM SPREAD OPERATOR ---");
const cursoCopiado = { ...curso, status: "Finalizado" };
console.log("Objeto Original:", curso.nome);
console.log("Objeto Copiado (com nova prop):", cursoCopiado.status);

// 7. Transformação do Objeto em JSON
console.log("\n--- 7. OBJETO EM JSON ---");
const cursoJSON = JSON.stringify(curso);
console.log("String JSON:", cursoJSON);
console.log("Tipo do dado:", typeof cursoJSON);