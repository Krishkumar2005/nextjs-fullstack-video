"use client"

import { useContext, useState, createContext } from "react"

type NotificationType = "success" | "info" | "warning" | "error"

interface NotificationContextType {
    showNotification: (message: string, type: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

function NotificationProvider({ children }: { children: React.ReactNode }) {

    const [notification, setNotification] = useState<{
        message: string,
        type: NotificationType,
        id: number
    } | null>(null)

    const showNotification = (message: string, type: NotificationType) => {
        console.log("Hiiiiiiiiiiiii")
        const id = Date.now()
        setNotification({ message, type, id });

        setTimeout(() => {
            setNotification((prevStateObject) => (prevStateObject?.id === id ? null : prevStateObject))
        }, 2000)
    }

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {notification && (
                <div className="fixed bottom-4 right-4 z-[100] w-60">
                    <div className={`alert ${getAlertClass(notification.type)} p-2 rounded-xl`}>
                        <span>{notification.message}</span>
                    </div>
                </div>
            )}
        </NotificationContext.Provider>
    )
}
function getAlertClass(type: NotificationType): string {
    switch (type) {
        case "success":
            return "bg-green-500";
        case "error":
            return "bg-red-500";
        case "warning":
            return "bg-red-500";
        case "info":
            return "bg-yellow-500";
        default:
            return "bg-yellow-500";
    }
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error(
            "useNotification must be used within a NotificationProvider"
        );
    }
    return context;
}


export default NotificationProvider