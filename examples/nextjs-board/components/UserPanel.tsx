// UserPanel.tsx 因人而异的部分。它是异步的服务端组件，直接在里面读 Cookie
import { logout } from '@/app/actions';
import { currentUser } from '@/lib/user';
import { LoginForm } from './LoginForm';
import { PostForm } from './PostForm';
 
export async function UserPanel() {
  const user = await currentUser();
  if (!user) return <LoginForm />;
  return (
    <>
      <form action={logout}>你好，{user} <button>退出</button></form>
      <PostForm />
    </>
  );
}
