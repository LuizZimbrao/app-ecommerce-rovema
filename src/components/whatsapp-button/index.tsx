import { FloatButton } from 'antd';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';

export function WhatsappButton({ link }: { link: string }) {
  return (
    <FloatButton
      href={link}
      icon={<FaWhatsapp />}
      type="primary"
      target="_blank"
      aria-label="Whatsapp"
    >
      <Link href={link} />
    </FloatButton>
  );
}
