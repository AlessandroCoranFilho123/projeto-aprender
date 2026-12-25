---
skill: mat30-criptografia-matematica
title: "Criptografia matemática"
---

A criptografia moderna usa propriedades dos inteiros — fatoração, logaritmo discreto, aritmética modular — para cifrar mensagens de forma que apenas quem tem a chave certa consiga ler.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** aplicar propriedades dos números inteiros e da aritmética modular em sistemas criptográficos.

### Criptografia simétrica vs assimétrica

Na criptografia **simétrica**, a mesma chave cifra e decifra (ex. AES). É rápida, mas exige que remetente e destinatário compartilhem a chave secreta.

Na criptografia **assimétrica** (chave pública), há um par de chaves: a pública cifra, a privada decifra. Qualquer um pode cifrar com a pública, mas só o dono da privada consegue decifrar.

### RSA

A segurança do RSA baseia-se na dificuldade de fatorar inteiros muito grandes em primos. Multiplicar dois primos grandes é fácil; desfazer (fatorar o produto) é inviável com computadores clássicos para tamanhos usados na prática (2048 bits ou mais).

A correção da decodificação vem do teorema de Euler: com $n = pq$ e expoentes $e$ (público) e $d$ (privado) tais que $ed \equiv 1 \pmod{\varphi(n)}$, vale

$$
(m^e)^d \equiv m^{ed} \equiv m \pmod n
$$

quando $\gcd(m, n) = 1$, porque $a^{\varphi(n)} \equiv 1 \pmod n$.

### Diffie-Hellman

O protocolo Diffie-Hellman permite duas partes trocarem uma chave secreta em canal público, baseando-se na dificuldade do logaritmo discreto: dado $g$ e $g^x \mod p$, é difícil recuperar $x$.

### Cifra de César

Exemplo histórico de criptografia de substituição: cada letra é deslocada por um número fixo de posições (ex. 3). É uma cifra de chave pública? Não — é simétrica e fraca, quebrada em segundos por análise de frequência.

### Outras peças

- Funções de hash (ex. SHA-256): fáceis de calcular, difíceis de inverter (unidirecionais na prática).
- Assinaturas digitais: cifrar com a chave privada, verificar com a pública, provando autoria sem expor a chave privada.
- Computadores quânticos ameaçam o RSA via algoritmo de Shor (fatoração em tempo quântico polinomial), motivando criptografia pós-quântica.

### Erros comuns

- Achar que a cifra de César é de chave pública: ela é simétrica e insegura.
- Achar que a chave privada do RSA pode ser divulgada: ela deve permanecer secreta; a pública é que é compartilhada.
- Confundir hash com cifragem: hash não se desfaz, cifragem sim (com a chave certa).
