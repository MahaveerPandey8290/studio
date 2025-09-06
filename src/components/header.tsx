import Logo from './logo';
import { UserNav } from './user-nav';

type HeaderProps = {
  userRole: 'Admin' | 'User';
};

export default function Header({ userRole }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-4">
            <UserNav userRole={userRole} />
          </nav>
        </div>
      </div>
    </header>
  );
}
