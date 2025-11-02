import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { getCookie, server_url } from "../../Utils/Script";





function ManagePlants() {
    const { register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting } } = useForm();

    const onSubmit = async (data) => {
        const url = `${server_url}/add-plant`;

        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('scientific_name', data.scientific_name);
        formData.append('category_id', data.category_id);
        formData.append('sunlight_requirement', data.sunlight_requirement);
        formData.append('watering_frequency', data.watering_frequency);
        formData.append('temperature_range', data.temperature_range);
        formData.append('description', data.description);
        formData.append('image', data.image[0]);
        formData.append('rupey', data.rupey); 

        try {

            await axios.post(url, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            toast.success('Plant added successfully!');
            reset();
        } catch (err) {
            toast.error(`Error adding plant: ${err.response?.data?.message || err.message}`);
        }
    };


    return (
        <div className="container py-5">
            <div className="card p-4 shadow-sm rounded">
                <h2 className="text-center mb-4">Add New Plant</h2>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <input
                                {...register('name', { required: 'Plant Name is required' })}
                                placeholder="Plant Name"
                                className="form-control"
                            />
                            {errors.name && <small className="text-danger">{errors.name.message}</small>}
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                {...register('scientific_name')}
                                placeholder="Scientific Name"
                                className="form-control"
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <select
                                {...register('category_id', { required: 'Please select a category' })}
                                className="form-select"
                            >
                                <option value="">Select Category</option>
                                <option value="1">Indoor</option>
                                <option value="2">Outdoor</option>
                                <option value="3">Succulent</option>
                                <option value="4">Herbs</option>
                                <option value="5">Flowering</option>
                            </select>
                            {errors.category_id && (
                                <small className="text-danger">{errors.category_id.message}</small>
                            )}
                        </div>


                        <div className="col-md-6 mb-3">
                            <input
                                {...register('sunlight_requirement')}
                                placeholder="Sunlight Requirement"
                                className="form-control"
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                {...register('watering_frequency')}
                                placeholder="Watering Frequency"
                                className="form-control"
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <input
                                {...register('temperature_range')}
                                placeholder="Temperature Range"
                                className="form-control"
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <input
                                type="number"
                                step="0.01"
                                {...register('rupey')}
                                placeholder="Rupey (₹)"
                                className="form-control"
                            />
                        </div>
                        
                        <div className="col-12 mb-3">
                            <label className="form-label">Plant Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                {...register('image', { required: 'Please select an image' })}
                                className="form-control"
                            />
                            {errors.image && (
                                <small className="text-danger">{errors.image.message}</small>
                            )}
                        </div>


                        <div className="col-12 mb-3">
                            <textarea
                                {...register('description')}
                                placeholder="Description"
                                className="form-control"
                                rows={3}
                            />
                        </div>

                        <div className="col-12 text-center">
                            <button
                                type="submit"
                                className="btn btn-success px-4"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Adding...' : 'Add Plant'}
                            </button>
                        </div>

                    </div>
                </form>
            </div>
        </div>

    );
}
export default ManagePlants;