import Image from 'next/image';
import ExtLink from './ExtLink';
import personalInfo from './data/personalInfo.json';

// Profile links, one per line, each with a small icon in front of its label.
const links = [
    {label: 'CV', href: '/cv.pdf', icon: '/images/cv-file-interface-symbol-svgrepo-com.svg'},
    {label: 'Google Scholar', href: personalInfo.socialMedia.GoogleScholar, icon: '/images/icons8-google-scholar.svg'},
];

const SupportingBox = (): JSX.Element => (
    <div className="flex flex-col items-start gap-1.5 font-semibold text-gray-700 dark:text-gray-200">
        {links.map((link) => (
            <span key={link.label} className="flex items-center gap-2">
                <Image src={link.icon} alt="" aria-hidden="true" width={20} height={20} draggable={false} className="dark:invert"/>
                <ExtLink href={link.href}>{link.label}</ExtLink>
            </span>
        ))}
    </div>
);

export default SupportingBox;
