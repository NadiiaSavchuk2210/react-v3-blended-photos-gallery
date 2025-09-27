import { FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

import style from "./Form.module.css";
import { useLocalStorage } from 'usehooks-ts'

interface FormProps {
  onSubmit: (query: string) => void;
}

export default function Form({ onSubmit }: FormProps) {
  const [query, setQuery, removeQuery] = useLocalStorage<string>('search', '');

  const handleSubmit = (formData: FormData) => {
    const search = formData.get('search') as string;
    const isEmptyQuery = search.trim().length === 0;
    if (isEmptyQuery) {
      toast.error('Please enter your search query.');
      return;
    }

    onSubmit(search);
    removeQuery();
    setQuery('');
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }

  return (
    <form className={style.form} action={handleSubmit}>
      <input
        className={style.input}
        placeholder="What do you want to write?"
        name="search"
        autoFocus
        value={query}
        onChange={handleChange}
      />

      <button className={style.button} type="submit">
        <FiSearch size="16px" />
      </button>
    </form>
  );
}
