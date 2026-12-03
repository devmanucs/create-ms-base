const words = (value) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());

const capitalize = (word) => word[0].toUpperCase() + word.slice(1);

export const toKebab = (value) => words(value).join("-");

export const toPascal = (value) => words(value).map(capitalize).join("");

export const toUpperSnake = (value) => words(value).join("_").toUpperCase();
