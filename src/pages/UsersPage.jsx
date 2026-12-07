import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/users";
import UserItem from "../components/UserItem";

function UsersPage() {
  const {
    data: users,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers
  });

  if (isLoading) {
    return <h2 className="status">Загрузка...</h2>;
  }

  if (isError) {
    return (
      <h2 className="error">
        Ошибка загрузки: {error.message}
      </h2>
    );
  }

  return (
    <div className="container">
      <header className="page-header">
        <h1>Список пользователей</h1>
        <p>Выберите пользователя, чтобы посмотреть подробную информацию.</p>
      </header>

      <div className="users-count">
        Всего пользователей: {users.length}
      </div>

      <div className="users-list">
        {users.map((user) => (
          <UserItem key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default UsersPage;