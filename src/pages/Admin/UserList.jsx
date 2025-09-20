import { useEffect, useState } from "react";
import { FaTrash, FaEdit, FaCheck, FaTimes } from "react-icons/fa";
import Loader from "../../component/Loader";
import { toast } from "react-toastify";
import {
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetUsersQuery,
} from "../../redux/api/usersApiSlice";
import Message from "../../component/Message";

const UserList = () => {
  const { data: users, refetch, isLoading, error } = useGetUsersQuery();

  const [deleteUser] = useDeleteUserMutation();
  const [updateUser] = useUpdateUserMutation();

  const [editableUserId, setEditableUserId] = useState(null);
  const [editableUsername, setEditableUsername] = useState("");
  const [editableEmail, setEditableEmail] = useState("");

  useEffect(() => {
    refetch();
  }, [refetch]);

  const deleteHandler = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(userId).unwrap();
        toast.success("User deleted successfully");
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || err.error);
      }
    }
  };

  const toggleEdit = (userId, username, email) => {
    if (editableUserId === userId) {
      setEditableUserId(null);
      setEditableUsername("");
      setEditableEmail("");
    } else {
      setEditableUserId(userId);
      setEditableUsername(username);
      setEditableEmail(email);
    }
  };

  const updateHandler = async (userId) => {
    try {
      await updateUser({
        userId,
        username: editableUsername,
        email: editableEmail,
      }).unwrap();
      toast.success("User updated successfully");
      setEditableUserId(null);
      setEditableUsername("");
      setEditableEmail("");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">USER</h1>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error?.message}
        </Message>
      ) : (
        <div className="flex flex-col md:flex-row">
          <table className="w-full md:w-4/5 mx-auto">
            <thead>
              <tr>
                <th className="py-2 px-4 text-left text-black">ID</th>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Admin</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user) => (
                <tr key={user._id}>
                  <td className="py-2 px-4">{user._id}</td>
                  <td className="py-2 px-4">
                    {editableUserId === user._id ? (
                      <input
                        type="text"
                        value={editableUsername}
                        onChange={(e) => setEditableUsername(e.target.value)}
                        className="border border-gray-300 rounded-md p-2"
                      />
                    ) : (
                      user.username
                    )}
                  </td>
                  <td className="py-2 px-4">
                    {editableUserId === user._id ? (
                      <input
                        type="text"
                        value={editableEmail}
                        onChange={(e) => setEditableEmail(e.target.value)}
                        className="border border-gray-300 rounded-md p-2"
                      />
                    ) : (
                      user.email
                    )}
                  </td>
                  <td className="px-4 py-2">
                    {user.isAdmin ? (
                      <FaCheck style={{ color: "green" }} />
                    ) : (
                      <FaTimes style={{ color: "red" }} />
                    )}
                  </td>
                  <td className="px-4 py-2 flex items-center gap-2">
                    {editableUserId === user._id ? (
                      <button
                        onClick={() => updateHandler(user._id)}
                        className="bg-blue-500 text-white rounded-md p-2"
                      >
                        <FaCheck />
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          toggleEdit(user._id, user.username, user.email)
                        }
                        className="bg-yellow-500 text-white rounded-md p-2"
                      >
                        <FaEdit />
                      </button>
                    )}
                    {!user.isAdmin && (
                      <button
                        onClick={() => deleteHandler(user._id)}
                        className="bg-red-500 text-white rounded-md p-2 font-bold"
                      >
                        <FaTrash />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserList;
