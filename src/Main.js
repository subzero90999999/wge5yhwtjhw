import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

function MainContent() {
  const client = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["albums"],
    queryFn: async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/albums");
      if (!response.ok) throw new Error("Ошибка при загрузке");
      return response.json();
    },
  });

  const { mutate } = useMutation({
    mutationFn: (newAlbum) => {
      return fetch("https://jsonplaceholder.typicode.com/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAlbum),
      });
    },
    onSuccess: () => {
      client.invalidateQueries(["albums"]);
      console.log("Альбом успешно улетел на сервер");
      alert("Готово! Альбом добавлен");
    },
  });

  if (isLoading) return <p> грузим данные</p>;
  if (error) return <p>Что-то пошло не так: {error.message}</p>;

  return (
    <div >
      <h2>Мои Альбомы</h2>

      <button
        onClick={() => mutate({ title: "Тестовый альбом" })}
      >
        Создать альбом
      </button>


      <div>
        {data && data.slice(0, 5).map(album => (
          <div key={album.id} >
            <strong>{album.title}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MainContent;