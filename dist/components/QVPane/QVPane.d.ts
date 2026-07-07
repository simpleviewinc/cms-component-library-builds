import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type QVPaneProps = {
    isOpen: boolean | boolean[];
    setIsOpen: React.Dispatch<React.SetStateAction<boolean | boolean[]>>;
} & SVComponentWithChildrenAndRef<'dialog'>;
declare const QVPane: ({ isOpen, setIsOpen, className, children, ref, ...args }: QVPaneProps) => React.JSX.Element;
export default QVPane;
