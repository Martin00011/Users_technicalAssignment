export default function initialsBuilder(name: string): string{
    return  name.split(" ").slice(0, 2).map(el=> el[0]).join('').toUpperCase();
}