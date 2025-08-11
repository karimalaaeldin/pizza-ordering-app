import { cache } from "@/lib/cache";
import { DATABASE } from "@/lib/prisma"

export const getCategories = cache(() => {
    const categories = DATABASE.category.findMany({
        orderBy: {
            order: 'asc'
        }
    });
    return categories
}, ['categories'], { revalidate: 3600 });