import Modal from "./Modal";

function ConfirmDeleteModal({
  title = "Подтвердите действие",
  description = "Вы уверены, что хотите удалить?",
  onConfirm,
  onCancel,
  confirmText = "Удалить",
}) {
  return (
    <Modal title={title} onClose={onCancel} width="w-[420px]">
      <div className="space-y-6">
        <div className="text-sm text-black/70">
          {description}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="h-10 px-4 rounded-full border cursor-pointer border-black/20 text-sm hover:bg-black/5 transition"
          >
            Отмена
          </button>

          <button
            onClick={onConfirm}
            className="h-10 px-5 rounded-full cursor-pointer bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmDeleteModal;
