// Оголошуємо інтерфейс IUser, що описує структуру одного користувача, який приходить з API JSONPlaceholder
export interface IUser {
    //унікальний ідентифікатор користувача
    id: number;
    //  ім’я користувача
    name: string;
    //  електронна пошта користувача
    email: string;
}