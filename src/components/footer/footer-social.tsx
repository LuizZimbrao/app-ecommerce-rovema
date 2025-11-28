import { Button, Flex } from 'antd';
import type { IconType } from 'react-icons/lib';

export type SocialProps = {
  Icon: IconType;
  link: string;
};

export function FooterSocial({ social }: { social: SocialProps[] }) {
  return (
    <Flex component="ul" align="center" gap="middle">
      {social.map(({ Icon, link }) => (
        <li key={link}>
          <Button
            type="primary"
            target="_blank"
            shape="circle"
            icon={<Icon size={22}  />}
            aria-label="Rede social"
            href={link}
          />
        </li>
      ))}
    </Flex>
  );
}
