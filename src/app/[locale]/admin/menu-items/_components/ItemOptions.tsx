import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Languages } from "@/constant/enums";
import { TTranslations } from "@/types/translations";
import { Extra, ExtraIngredients, ProductSizes, Size } from "@prisma/client";
import { Plus, Trash2 } from "lucide-react";
import { useParams } from "next/navigation";
import React from "react";

export enum ItemOptionKeys {
  SIZES,
  EXTRAS,
}
const sizesName = [ProductSizes.SMALL, ProductSizes.MEDIUM, ProductSizes.LARGE];
const extrasName = [
  ExtraIngredients.BACON,
  ExtraIngredients.BBQ,
  ExtraIngredients.CHEESE,
  ExtraIngredients.MUSHROOM,
  ExtraIngredients.ONION,
  ExtraIngredients.PEPPER,
  ExtraIngredients.TOMATO,
];

const handleOptions = <T extends Size | Extra>(
  setState: React.Dispatch<React.SetStateAction<Partial<T>[]>>
) => {
  const addOption = () => {
    setState((prev: Partial<T>[]) => {
      return [
        ...prev,
        { name: "" as string, price: 0 as number } as Partial<T>,
      ];
    });
  };

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
    fieldName: keyof T
  ) => {
    const newValue = e.target.value;
    setState((prev: Partial<T>[]) => {
      const newSizes = [...prev];
      newSizes[index] = { ...newSizes[index], [fieldName]: newValue };
      return newSizes;
    });
  };

  const removeOption = (indexToRemove: number) => {
    setState((prev: Partial<T>[]) => {
      return prev.filter(
        (_: Partial<T>, index: number) => index !== indexToRemove
      );
    });
  };

  return { addOption, onChange, removeOption };
};

export default function ItemOptions<T extends Size | Extra>({
  translations,
  setState,
  state,
  optionKeys,
}: {
  translations: TTranslations;
  setState: React.Dispatch<React.SetStateAction<Partial<T>[]>>;
  state: Partial<T>[];
  optionKeys: ItemOptionKeys;
}) {
  const { addOption, onChange, removeOption } = handleOptions(setState);
  const isThereAvailableOptions = () => {
    switch (optionKeys) {
      case ItemOptionKeys.SIZES:
        return sizesName.length > state.length;
      case ItemOptionKeys.EXTRAS:
        return extrasName.length > state.length;
    }
  };
  return (
    <>
      {state.length > 0 && (
        <ul>
          {state.map((item, index) => {
            return (
              <li key={index} className="flex gap-2 mb-2">
                <div className="space-y-1 basis-1/2">
                  <Label>Name</Label>
                  <SelectName
                    item={item}
                    index={index}
                    onChange={onChange}
                    currentState={state}
                    optionKeys={optionKeys}
                  />
                </div>
                <div className="space-y-1 basis-1/2">
                  <Label>Extra Price</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    min={0}
                    value={item.price}
                    className="bg-white focus:!ring-0"
                    name="price"
                    onChange={(e) => onChange(e, index, "price")}
                  />
                </div>
                <div className="flex items-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => removeOption(index)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {isThereAvailableOptions() && (
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={addOption}
        >
          <Plus />
          {optionKeys === ItemOptionKeys.SIZES
            ? translations.admin["menu-items"].addItemSize
            : translations.admin["menu-items"].addExtraItem}
        </Button>
      )}
    </>
  );
}

const SelectName = <T extends Size | Extra>({
  item,
  index,
  onChange,
  currentState,
  optionKeys,
}: {
  item: Partial<T>;
  index: number;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
    fieldName: keyof T
  ) => void;
  currentState: Partial<T>[];
  optionKeys: ItemOptionKeys;
}) => {
  const { locale } = useParams();
  const getNames = () => {
    switch (optionKeys) {
      case ItemOptionKeys.SIZES:
        const filteredSizes = sizesName.filter(
          (size) => !currentState.some((s) => s.name === size)
        );
        return filteredSizes;
      case ItemOptionKeys.EXTRAS:
        const filteredExtras = extrasName.filter(
          (extra) => !currentState.some((e) => e.name === extra)
        );
        return filteredExtras;
    }
  };
  const names = getNames();
  return (
    <Select
      defaultValue={item.name}
      onValueChange={(value) => {
        onChange(
          {
            target: { value },
          } as React.ChangeEvent<HTMLInputElement>,
          index,
          "name"
        );
      }}
    >
      <SelectTrigger
        className={`bg-white border-none mb-4 focus:ring-0 ${
          locale === Languages.AR ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* <SelectValue>{item.name ? item.name : "Select a sizes"}</SelectValue> */}
        <SelectValue placeholder="Select a sizes">{item.name}</SelectValue>
      </SelectTrigger>
      <SelectContent className="bg-transparent border-none z-50 bg-gray-100">
        <SelectGroup className="bg-background text-accent z-50">
          {names.map((name, index) => (
            <SelectItem
              key={index}
              value={name}
              className="hover:!bg-primary hover:!text-white text-accent !bg-transparent"
            >
              {name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
