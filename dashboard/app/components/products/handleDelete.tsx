
import axios from "axios";
import Swal from "sweetalert2";

export const handleDelete = async (productId: string, fetchProducts: () => void) => {
    const confirm = await Swal.fire({
        title: "Bạn có chắc chắn?",
        text: "Sản phẩm sẽ bị xóa vĩnh viễn!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Xóa",
        cancelButtonText: "Hủy"
    });

    if (!confirm.isConfirmed) return;

    try {
        await axios.delete(`http://localhost:8000/products/${productId}`, {
            withCredentials: true
        });

        Swal.fire({
            icon: "success",
            title: "Đã xóa",
            text: "Sản phẩm đã được xóa"
        });

        fetchProducts(); // gọi lại API sau khi xóa
    } catch (err) {
        console.error("Lỗi khi xóa:", err);
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Không thể xóa sản phẩm"
        });
    }
};
