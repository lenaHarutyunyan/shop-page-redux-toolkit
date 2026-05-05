import { useNavigate, useParams } from "react-router-dom";
import { UserIcon, UserCircleIcon } from "@heroicons/react/24/outline";

function GenderSwitch() {
  const navigate = useNavigate();
  const { genderKey } = useParams(); 

  const items = [
    {
      key: "woman",
      Icon: UserCircleIcon,
      active:
        "border-pink-500 text-pink-600 bg-pink-50",
      inactive:
        "border-pink-200 text-pink-300 hover:border-pink-400 hover:text-pink-500",
    },
    {
      key: "man",
      Icon: UserIcon,
      active:
        "border-blue-500 text-blue-600 bg-blue-50",
      inactive:
        "border-blue-200 text-blue-300 hover:border-blue-400 hover:text-blue-500",
    },
  ];

  return (
    <div className="flex flex-col gap-2">
      {items.map(({ key, Icon, active, inactive }) => {
        const isActive = genderKey === key;

        return (
          <button
            key={key}
            onClick={() => navigate(`/${key}`)} 
            className={`w-10 h-10 rounded-lg border  cursor-pointer flex items-center justify-center transition
              ${isActive ? active : inactive}`}
          >
            <Icon className="w-6 h-6" />
          </button>
        );
      })}
    </div>
  );
}

export default GenderSwitch;
