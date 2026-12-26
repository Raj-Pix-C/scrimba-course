export default function getArea(rooms) {
    const area = rooms.reduce( (acc, curr) => {
        return acc = acc+curr
    }, 0);
    return area
}