import { create } from "zustand";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";
<<<<<<< HEAD
=======
import { useAuthStore } from "./useAuthStore";
>>>>>>> 54d39b3db682d4814dc8c2e51ca1781fbecc03ff

export const useGroupStore = create((set, get) => ({
    messages: [],
    groups: [],
    selectedGroup: null,
    isGroupsLoading: false,
    isMessagesLoading: false,
    currentPage: 1,
    hasMoreMessages: true,
<<<<<<< HEAD
    groups: [],
    isFetchingGroups: false,
=======
    isFetchingGroups: false,
    typingUsers: {},
>>>>>>> 54d39b3db682d4814dc8c2e51ca1781fbecc03ff



    setGroupMessages: (newMessages) => {
        set({ messages: newMessages }); // ✅ Messages overwrite kar raha hai
<<<<<<< HEAD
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
=======
    },

    fetchGroups: async () => {
        const userId = localStorage.getItem("userId");
        if (!userId) {
            console.error("No user ID found");
            return;
        }

        set({ isFetchingGroups: true });
        try {
            const res = await axiosInstance.get(`/groups/my-groups/`);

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
            const token = localStorage.getItem('token');
            if (!token) {
                throw new Error('No authentication token found');
            }
            const res = await axiosInstance.post("/groups/create", groupData, {
                headers: {
                Authorization: `Bearer ${token}`
            }
            });
            set((state) => ({
                groups: [...state.groups, res.data.group]
            }));
            toast.success("Group created successfully");
        } catch (error) {
            console.error("Error creating group:", error);
            toast.error(error.response?.data?.message || "Failed to create group");
        }
    },


    getMessages: async (groupId, page = 1) => {
        set({ isMessagesLoading: true });
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                throw new Error('No authentication token found');
            }
            const res = await axiosInstance.get(`/groups/messages/${groupId}`, {
                params: { page },
                headers: {
                    Authorization: `Bearer ${token}`
                }
             });
             const newMessages = res.data;
             console.log("Fetched group messages:", newMessages);
     
             set({
                 messages: newMessages, 
                 currentPage: page,
                 hasMoreMessages: newMessages.length > 0
             });
>>>>>>> 54d39b3db682d4814dc8c2e51ca1781fbecc03ff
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
<<<<<<< HEAD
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
=======
        const { selectedGroup } = get();
        if (!selectedGroup) return;
        
        const { socket, connectSocket } = useAuthStore.getState();
        const userId = localStorage.getItem("userId");
        const username = localStorage.getItem("username");

        if (!socket || !socket.connected) {
            connectSocket();
            return;
        }

        // Clear previous listeners
        socket.off("newGroupMessage");
        socket.off("userTyping");
        socket.off("userStoppedTyping");

        // Message handler
        socket.on("newGroupMessage", (newMessage) => {
            if (newMessage?.groupId === selectedGroup._id) {
                set((state) => ({ messages: [...state.messages, newMessage] }));
>>>>>>> 54d39b3db682d4814dc8c2e51ca1781fbecc03ff
            }
        });

        // Typing handlers
        const handleUserTyping = ({ userId, username }) => {
            console.log('Received typing event for user:', userId);
            set((state) => {
                // Only update if this is a new typing user
                if (!state.typingUsers[userId]) {
                    return { 
                        typingUsers: { ...state.typingUsers, [userId]: username }
                    };
                }
                return state;
            });
        };

        const handleUserStoppedTyping = ({ userId }) => {
            console.log('Received stop typing event for user:', userId);
            set((state) => {
                if (state.typingUsers[userId]) {
                    const updated = {...state.typingUsers};
                    delete updated[userId];
                    return { typingUsers: updated };
                }
                return state;
            });
        };

        socket.on("userTyping", handleUserTyping);
        socket.on("userStoppedTyping", handleUserStoppedTyping);

        // Join group room
        socket.emit("joinGroup", { 
            groupId: selectedGroup._id, 
            userId,
            username
        });

        // Return cleanup function
        return () => {
            socket.off("newGroupMessage");
            socket.off("userTyping", handleUserTyping);
            socket.off("userStoppedTyping", handleUserStoppedTyping);
        };
    },
    
<<<<<<< HEAD
    unsubscribeFromGroupMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (socket) {
            socket.off("newGroupMessage");
            socket.emit("leaveGroupChat", get().selectedGroup?.id);
        }
    },
=======
    
      unsubscribeFromGroupMessages: () => {
        const { socket } = useAuthStore.getState();
        const { selectedGroup } = get();
        if (socket && selectedGroup) {
          socket.off("newGroupMessage");
          socket.emit("leaveGroup", { groupId: selectedGroup.id, userId: localStorage.getItem("userId") });
        }
      },
>>>>>>> 54d39b3db682d4814dc8c2e51ca1781fbecc03ff
    

    setSelectedGroup: (selectedGroup) => set({ selectedGroup })
}));
