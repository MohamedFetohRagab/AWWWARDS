import { ButtonHTMLAttributes, ReactNode } from "react";

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
  Containerclass?: string;
}

const Button = ({
  leftIcon,
  rightIcon,
  children,
  Containerclass,
  ...rest
}: IProps) => {
  return (
    <button
      {...rest}
      className={` group flex justify-center items-center relative z-10 w-fit cursor-pointer overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black ${Containerclass}`}
    >
      {leftIcon}
      <span className="relative inline-flex overflow-hidden font-general text-xs uppercase">
        {children}
      </span>
      {rightIcon}
    </button>
  );
};

export default Button;
