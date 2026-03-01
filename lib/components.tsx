import React from "react";


interface ComponentProps {
  props: Record<string, string | number | boolean | string[] | undefined>;
  emit?: (event: string) => void;
  children?: React.ReactNode;
}


export const Container = ({ props, children }: ComponentProps) => (
  <div className={String(props.className || "")}>{children}</div>
);

export const PetGrid = ({ props, children }: ComponentProps) => {
  const columnMap: Record<number, string> = {
    1: "xl:grid-cols-1",
    2: "xl:grid-cols-2",
    3: "xl:grid-cols-3",
    4: "xl:grid-cols-4",
  };
  const columnClass = columnMap[Number(props.columns)] || "xl:grid-cols-3";

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 ${columnClass} gap-6 ${props.className || ""}`}
    >
      {children}
    </div>
  );
};


export const PetCard = ({ props, emit }: ComponentProps) => {
  const personalityTraits = Array.isArray(props.personality) ? props.personality : [];

  return (
    <div
      className="group bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer border border-slate-100 p-5"
      onClick={() => emit?.("click")}
    >
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">
          {String(props.name)}
        </h3>
        <p className="text-sm text-slate-600 mb-3">
          {String(props.breed)} | {String(props.age)}
        </p>
        {personalityTraits.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {personalityTraits.slice(0, 3).map((trait: string, idx: number) => (
              <span
                key={idx}
                className="text-xs bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full font-medium border border-amber-100"
              >
                {trait}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const PetDetail = ({ props, children, emit }: ComponentProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <button
        onClick={() => emit?.("back_to_grid")}
        className="text-amber-600 hover:text-amber-800 text-sm mb-4 flex items-center gap-1"
      >
        Back to pets
      </button>
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-800">{String(props.name)}</h1>
        <p className="text-lg text-gray-600">
          {String(props.breed)} | {String(props.age)}
        </p>
        {props.description && (
          <p className="text-gray-700 leading-relaxed">{String(props.description)}</p>
        )}
        <button
          onClick={() => emit?.("click")}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Start Adoption Process
        </button>
      </div>
      {children}
    </div>
  );
};


export const Text = ({ props }: ComponentProps) => {
  const allowedTags = ["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "label", "div"] as const;
  const variant = String(props.variant || "p").toLowerCase() as typeof allowedTags[number];
  const TagName = (allowedTags.includes(variant) ? variant : "p") as any;

  return <TagName className={String(props.className || "")}>{props.content}</TagName>;
};

export const Badge = ({ props }: ComponentProps) => (
  <span className="px-4 py-2 rounded-xl text-sm font-semibold bg-amber-50 text-amber-700 border border-amber-200">
    {props.label}
  </span>
);

export const Button = ({ props, emit }: ComponentProps) => (
  <button
    onClick={() => emit?.("click")}
    className="px-6 py-3 rounded-xl font-semibold bg-amber-600 text-white"
  >
    {props.label}
  </button>
);
