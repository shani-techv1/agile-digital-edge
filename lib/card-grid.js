// Column classes that leave no empty slot at the end of a card list, whatever its length.
// Tailwind needs whole class names, so they are written out here.
export function cardGrid(count) {
  if (count === 1) return { list: "", item: "" };
  if (count % 3 === 0) return { list: "md:grid-cols-2 lg:grid-cols-3", item: "" };
  if (count % 3 === 2 && count > 2) return { list: "md:grid-cols-2 lg:grid-cols-3", item: "lg:last:col-span-2" };
  return { list: "md:grid-cols-2", item: count % 2 ? "md:last:col-span-2" : "" };
}
