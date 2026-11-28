export const bookCovers = [
  { src: "/images/books/protocol.png", title: "The Midnight Protocol", author: "Victor Hale" },
  { src: "/images/books/knock.png", title: "They Knock After Midnight", author: "Damian Withlow" },
  { src: "/images/books/almosts.png", title: "A Thousand Almosts", author: "Sofia Laurent" },
  { src: "/images/books/shadows.png", title: "Shadows Don't Lie", author: "Naomi Cross" },
  { src: "/images/books/informant.png", title: "The Devil's Informant", author: "Theo Raines" },
  { src: "/images/books/kingdom.png", title: "Kingdom of Hollow Light", author: "Rowan Blackthorn" },
  { src: "/images/books/silence.png", title: "The Silence Between Us", author: "Caleb Rowan" },
  { src: "/images/books/sky.png", title: "A Sky Without Edges", author: "Elise Rowan" },
  { src: "/images/books/rewire.png", title: "Rewire Your Reality", author: "Dr. Elena Voss" },
  { src: "/images/books/witness.png", title: "The Last Witness Sleeps", author: "Adrian Voss" },
  { src: "/images/books/alibis.png", title: "City of Broken Alibis", author: "Jack Mercer" },
] as const;

export function booksFrom(start: number) {
  const index = ((start % bookCovers.length) + bookCovers.length) % bookCovers.length;
  return [...bookCovers.slice(index), ...bookCovers.slice(0, index)];
}
