import { atom } from "jotai";

type UserAtomType = {
  email: string | null;
  phone: string | null;
  firstName: string | null;
  lastName: string | null;
};

export const userAtom = atom<UserAtomType>({
  email: null,
  phone: null,
  firstName: null,
  lastName: null,
});
