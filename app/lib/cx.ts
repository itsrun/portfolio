// Joins class names, skipping the ones a condition turned off.
export default function cx(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
