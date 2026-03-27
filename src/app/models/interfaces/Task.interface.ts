export enum Levels{
    "Info",
    "Urgent",
    "Blocking"
}

export interface ITask{
    title:string;
    descripcion?:string;
    completed: boolean;
    level: Levels
}