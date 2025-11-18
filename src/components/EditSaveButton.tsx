// components/EditSaveButton.tsx
import React from "react";
import { Button } from "@/components/ui/button";

// components/EditSaveButton.tsx
interface EditSaveButtonProps {
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  disabled: boolean;
}

const EditSaveButton: React.FC<EditSaveButtonProps> = ({
  isEditing,
  onEdit,
  onSave,
  onCancel,
  disabled,
}) => {
  return (
    <div className="flex space-x-2">
      <Button
        onClick={onEdit}
        disabled={disabled || isEditing}
         // Ajout de la condition disabled
         className="rounded-full bg-white text-black px-4 py-2 hover:bg-white hover:text-black"

      >
        Edit
      </Button>
      <Button onClick={onSave} disabled={!isEditing}
      className="rounded-full bg-white text-black px-4 py-2 hover:bg-white hover:text-black"
>
        Save
      </Button>
      <Button onClick={onCancel} disabled={!isEditing}   
      className="rounded-full bg-white text-black px-4 py-2 hover:bg-white hover:text-black"
      >
        Cancel
      </Button>
    </div>
  );
};

export default EditSaveButton;
