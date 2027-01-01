// AddForm.tsx 输入框。正在输入的文字只有它自己关心，所以状态留在这里，不往上放
import { useState, type FormEvent } from 'react';
 
export function AddForm({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault(); // 阻止浏览器刷新页面
    onAdd(text);
    setText('');
  };
  return (
    <form onSubmit={submit}>
      <label>
        新的待办 <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <button disabled={!text.trim()}>添加</button>
    </form>
  );
}
