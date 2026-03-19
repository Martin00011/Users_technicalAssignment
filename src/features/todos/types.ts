export type TodoT = {
    userId: number,
    id: number,
    title: string,
    completed: boolean
}

export type TodosFiltersT = {
    status: "all" | "completed" | "pending";
    title: string;
    userId: number | null;
    userName: string;
}