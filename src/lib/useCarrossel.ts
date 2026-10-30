import { useCallback, useEffect, useRef, useState } from "react";

/** Largura de um card + gap: quanto o trilho anda a cada clique na seta. */
function passo(el: HTMLElement) {
  const card = el.firstElementChild as HTMLElement | null;
  return card ? card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0) : el.clientWidth;
}

/**
 * Arrastar o trilho com o mouse (no toque o navegador já faz isso sozinho).
 * Só age quando o trilho está marcado com data-arrastavel. Devolve a função de limpeza.
 */
function arrastarComMouse(el: HTMLElement) {
  let pressionado = false;
  let arrastou = false;
  let inicioX = 0;
  let inicioScroll = 0;

  const down = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !el.hasAttribute("data-arrastavel")) return;
    pressionado = true;
    arrastou = false;
    inicioX = e.clientX;
    inicioScroll = el.scrollLeft;
  };

  const move = (e: PointerEvent) => {
    if (!pressionado) return;
    const dx = e.clientX - inicioX;
    // Uma folga de alguns pixels para um clique comum não virar arraste
    if (!arrastou && Math.abs(dx) > 6) {
      arrastou = true;
      el.setPointerCapture(e.pointerId);
      el.setAttribute("data-arrastando", "");
      window.getSelection()?.removeAllRanges();
    }
    if (arrastou) el.scrollLeft = inicioScroll - dx;
  };

  const up = () => {
    if (!pressionado) return;
    pressionado = false;
    if (!arrastou) return;
    el.removeAttribute("data-arrastando");
    // Encaixa num card, puxando para o lado do gesto se andou pelo menos 15% de um card
    const p = passo(el);
    const delta = el.scrollLeft - inicioScroll;
    const cards = Math.abs(delta) > p * 0.15 ? Math.sign(delta) * Math.max(1, Math.round(Math.abs(delta) / p)) : 0;
    el.scrollTo({ left: inicioScroll + cards * p, behavior: "smooth" });
  };

  // O clique que vem junto com o fim do arraste não pode abrir o link do card
  const click = (e: MouseEvent) => {
    if (!arrastou) return;
    e.preventDefault();
    e.stopPropagation();
    arrastou = false;
  };

  // Sem o "fantasma" de arrastar imagem/link do navegador
  const dragstart = (e: DragEvent) => e.preventDefault();

  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  el.addEventListener("click", click, true);
  el.addEventListener("dragstart", dragstart);
  return () => {
    el.removeEventListener("pointerdown", down);
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerup", up);
    el.removeEventListener("pointercancel", up);
    el.removeEventListener("click", click, true);
    el.removeEventListener("dragstart", dragstart);
    el.removeAttribute("data-arrastando");
  };
}

/**
 * Setas e contador de um trilho com scroll horizontal (depoimentos, projetos no mobile).
 * Quando `chave` muda (ex.: troca de filtro), o trilho volta para o início.
 * Se o trilho não rola (ex.: virou grade no desktop), total fica 1 e as setas somem.
 * `arrastar` liga o arraste com o mouse (o toque já funciona sempre).
 */
export function useCarrossel<T extends HTMLElement>(chave: string, { arrastar = false } = {}) {
  const trilho = useRef<T>(null);
  const [nav, setNav] = useState({ atual: 1, total: 1, inicio: true, fim: true });

  const atualizar = useCallback(() => {
    const el = trilho.current;
    if (!el) return;
    const p = passo(el);
    const rola = el.scrollWidth > el.clientWidth + 8;
    const porTela = Math.max(1, Math.round(el.clientWidth / p));
    const total = rola ? Math.max(1, el.children.length - porTela + 1) : 1;
    const atual = Math.min(total, Math.round(el.scrollLeft / p) + 1);
    if (arrastar) el.toggleAttribute("data-arrastavel", rola);
    setNav({ atual, total, inicio: el.scrollLeft < 8, fim: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, [arrastar]);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    atualizar();
    const soltarMouse = arrastar ? arrastarComMouse(el) : undefined;
    el.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      soltarMouse?.();
      el.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, [atualizar, chave, arrastar]);

  const mover = (dir: 1 | -1) => {
    const el = trilho.current;
    if (el) el.scrollBy({ left: dir * passo(el), behavior: "smooth" });
  };

  return { trilho, nav, mover };
}
