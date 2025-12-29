// User Components

const Users = ({ data }) => {
    return (
        <>
            <h2>User List</h2>
            {data.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </>
    );
};

export default Users;
