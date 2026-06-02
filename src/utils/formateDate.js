export const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('ka-GE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })
}