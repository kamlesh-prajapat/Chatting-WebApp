import { create } from "zustand";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

export const useGroupStore = create((set, get) => ({
    messages: [],
    groups: [],
    selectedGroup: null,
    isGroupsLoading: false,
    isMessagesLoading: false,
    currentPage: 1,
    hasMoreMessages: true,
    groups: [],
    isFetchingGroups: false,



    setGroupMessages: (newMessages) => {
        set({ messages: newMessages }); // ✅ Messages overwrite kar raha hai
    },

    fetchGroups: async () => {
        const userId = localStorage.getItem("userId");
        if (!userId) {
            console.error("No user ID found");
            return;
        }

        set({ isFetchingGroups: true });
        try {
            const res = await axiosInstance.get(`/groups/my-groups/${userId}`);

            console.log("Fetched groups data:", res.data);
            set({ groups: res.data || [] });
        } catch (error) {
            console.error("Error fetching groups:", error);
            toast.error(error.response?.data?.message || "Failed to fetch groups");
            set({ groups: [] });
        } finally {
            set({ isFetchingGroups: false });
        }
    },

    createGroup: async (groupData) => {
        try {
            const res = await axiosInstance.post("/groups/create", groupData);
            set((state) => ({
                groups: [...state.groups, res.data.group]
            }));
            toast.success("Group created successfully");
        } catch (error) {
            console.error("Error creating group:", error);
            toast.error(error.response?.data?.message || "Failed to create group");
        }
    },

    getGroups: async () => {
        try {
            const res = await axiosInstance.get("/groups");
            set({ groups: res.data });
        } catch (error) {
            toast.error("Failed to load groups.");
        }
    },

    getMessages: async (groupId, page = 1) => {
        set({ isMessagesLoading: true });
        try {
            const res = await axiosInstance.get(`/groups/messages/${groupId}`, { params: { page } });
            set((state) => ({
                messages: [...state.messages, ...res.data],
                currentPage: page,
                hasMoreMessages: res.data.length > 0
            }));
        } catch (error) {
            toast.error("Failed to load messages.");
        } finally {
            set({ isMessagesLoading: false });
        }
    },

    sendMessage: async (formData) => {
        const { selectedGroup } = get();
        if (!selectedGroup) {
            toast.error("No group selected.");
            return;
        }

        try {
            const res = await axiosInstance.post(`/groups/send/${selectedGroup._id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            set((state) => ({ messages: [...state.messages, res.data] }));
        } catch (error) {
            toast.error("Failed to send message.");
        }
    },

    subscribeToGroupMessages: () => {
        const { selectedGroup } = get(); // Group chat ke liye selectedGroup
        if (!selectedGroup) {
            console.warn("No group selected for message subscription");
            return;
        }
    
        const { socket, connectSocket } = useAuthStore.getState();
    
        if (socket) {
            socket.off("newGroupMessage"); // ✅ Remove previous listeners
        }
    
        const handleNewGroupMessage = (newMessage) => {
            if (!newMessage || !selectedGroup.id) return;
    
            // Check if the new message belongs to the selected group
            if (newMessage.groupId === selectedGroup.id) {
                set((state) => ({
                    messages: [...state.messages, newMessage], // Add new message to state
                }));
            }
        };
    
        const handleSocketError = (error) => {
            console.error("Socket error:", error);
            setTimeout(() => {
                connectSocket();
                setupSocket();
            }, 5000);
        };
    
        const setupSocket = () => {
            if (!socket || !socket.connected) {
                connectSocket();
    
                socket.once("connect", () => {
                    const roomId = selectedGroup.id; // Group ID as roomId
                    socket.emit("joinGroupChat", roomId);
                    socket.on("newGroupMessage", handleNewGroupMessage);
                    socket.on("error", handleSocketError);
                });
            } else {
                socket.on("newGroupMessage", handleNewGroupMessage);
                socket.on("error", handleSocketError);
                const roomId = selectedGroup.id;
                socket.emit("joinGroupChat", roomId);
            }
        };
    
        setupSocket();
    
        set({
            unsubscribeFromGroupMessages: () => {
                if (socket) {
                    socket.off("newGroupMessage", handleNewGroupMessage);
                    socket.off("error", handleSocketError);
                    const roomId = selectedGroup.id;
                    socket.emit("leaveGroupChat", roomId);
                }
            }
        });
    },
    
    unsubscribeFromGroupMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (socket) {
            socket.off("newGroupMessage");
            socket.emit("leaveGroupChat", get().selectedGroup?.id);
        }
    },
    

    setSelectedGroup: (selectedGroup) => set({ selectedGroup })
}));
