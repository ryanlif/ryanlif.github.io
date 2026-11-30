import Link from 'next/link';
import Image from 'next/image';
import NavLink from './NavLink';
import {Sun, Moon} from 'react-feather';

interface HeaderProps{
    mounted: any,
    resolvedTheme: any,
    setTheme: any,
    scrolled: any
}
const Header = ({mounted, resolvedTheme, setTheme, scrolled}: HeaderProps): JSX.Element => {
    return (
        <header className={`z-10 pt-4 sm:pt-10 pb-1 mb-10 pl-0 top-0 right-0 left-0 transition border-b ${scrolled ? 'border-gray-400' : 'bg-transparent border-transparent'} sticky w-screen backdrop-filter backdrop-blur-md`}>
            {/* Phones: logo and theme button on the first row, page links on a second row so none get cut off.
                Wider screens: logo on the left, page links and theme button together on the right, all on one row. */}
            <div className="pl-5 pr-5 sm:pr-0 sm:h-0 sm:pb-9 max-w-4xl w-full flex flex-wrap sm:flex-nowrap items-center gap-y-2 m-auto">
                <Link href="/">
                    <Image className="cursor-pointer transition-colors flex !p-1 rounded-md mr-2 sm:mr-8 hover:bg-gray-300 text-lg dark:bg-white dark:rounded-full dark:brightness-90 dark:hover:bg-gray-300"
                        src="/favicon/dora.png"
                        width={45}
                        height={45}
                        alt="favicon"/>
                </Link>
                <nav className="order-3 sm:order-2 w-full sm:w-auto sm:ml-auto flex items-center justify-between sm:justify-end">
                    <NavLink title="About" href="/#about"/>
                    <NavLink title="Publications" href="/publications"/>
                    <NavLink title="Projects" href="/projects"/>
                    <NavLink title="Teaching" href="/teaching"/>
                    <NavLink title="Service" href="/service"/>
                </nav>
                    <button
                        type="button"
                        aria-label="Change theme"
                        className="order-2 sm:order-3 ml-auto sm:ml-0 sm:mr-4 cursor-pointer hover:bg-gray-300 p-1 dark:hover:bg-gray-600 focus:outline-none focus:ring focus:border-blue-30 rounded-md"
                        disabled={!mounted}
                        onClick={() => {
                            setTheme(resolvedTheme === 'light' ? 'dark' : 'light');
                        }}>
                        <abbr title="Switch theme">
                            {/* The theme is only known in the browser; render a same-size placeholder until then so server and client HTML match. */}
                            {!mounted ? (
                                <span className="block" style={{width: 22, height: 22}}/>
                            ) : resolvedTheme === 'light' ? (
                                <Moon
                                    size={22}
                                    aria-label="Moon"
                                />
                            ) : (
                                <Sun
                                    size={22}
                                    aria-label="Sun"
                                />
                            )}
                        </abbr>
                    </button>
            </div>
        </header>
        
    );
};



export default Header;
