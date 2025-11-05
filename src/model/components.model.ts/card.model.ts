export interface CardcompoProps {
  title?: string;
  value?: string | number;
  fromColor?: string;
  toColor?: string;
  icon?: string | React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  inactiveBgColor?: string;
  inactiveTextColor?: string;
}
