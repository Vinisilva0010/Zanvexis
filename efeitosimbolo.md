Use assim:

tsx
<section className="relative overflow-hidden">
  {/* Tunel de fundo — Seventh Arc otimizado */}
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
    <svg
      aria-hidden="true"
      className="animate-zoom-void absolute left-1/2 top-1/2 h-[68vh] w-[68vh] min-h-[380px] min-w-[380px] -translate-x-1/2 -translate-y-1/2 opacity-[0.22] will-change-transform motion-reduce:animate-none"
      viewBox="0 0 600 600"
      fill="none"
    >
      <path
        d="M122 350C104 231 176 119 287 108C394 96 470 171 455 270C444 345 384 406 296 419"
        stroke="var(--color-support)"
        strokeWidth="29"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M150 180H421L190 417H463"
        stroke="var(--color-support)"
        strokeWidth="29"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M183 200H393L215 384H429"
        stroke="var(--color-base)"
        strokeWidth="27"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M125 351L151 378M432 386H465"
        stroke="var(--color-shock)"
        strokeWidth="13"
        strokeLinecap="round"
      />

      <circle
        cx="288"
        cy="280"
        r="18"
        fill="var(--color-identity)"
        stroke="var(--color-support)"
        strokeWidth="9"
      />
    </svg>
  </div>

  {/* Seu conteúdo sempre acima do símbolo */}
  <div className="relative z-10">
    <h1>Seu conteúdo</h1>
  </div>
</section>
O que não pode esquecer
O elemento pai precisa ter:

tsx
className="relative overflow-hidden"
Sem relative, o absolute inset-0 pode se posicionar em relação a outro elemento da página.

Seu conteúdo deve ficar acima:

tsx
className="relative z-10"
O símbolo fica no fundo com:

tsx
z-0 pointer-events-none
Então ele não bloqueia clique, link, botão, formulário nem scroll.

A classe animate-zoom-void precisa continuar no seu globals.css. Ela é quem produz o túnel; sem ela, o SVG aparece parado.

Como o SVG usa viewBox, ele é escalável e não perde definição quando você muda h-[68vh], w-[68vh], opacidade ou tamanho.