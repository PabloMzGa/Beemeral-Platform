import bpy
from mathutils import Vector
import math
import sys
import os



def rotate_camera_to_origin(cam, target_location):
    # Calculate the direction vector from the camera to the target
    direction = target_location - cam.location

    # Normalize the direction vector
    direction.normalize()

    # Calculate the rotation matrix
    rot_matrix = direction.to_track_quat('-Z', 'Y').to_matrix()

    # Convert the rotation matrix to Euler angles
    euler_rotation = rot_matrix.to_euler()

    # Apply the rotation to the camera
    cam.rotation_euler = euler_rotation

def is_in_frustum(camera, obj):
    # Get the camera's projection matrix
    proj_matrix = camera.calc_matrix_camera(
        bpy.context.evaluated_depsgraph_get(), 
        x=bpy.context.scene.render.resolution_x, 
        y=bpy.context.scene.render.resolution_y
    )

    # Get the object's bounding box corners
    bbox_corners = [(proj_matrix @ (camera.matrix_world.inverted() @ obj.matrix_world @ Vector(tuple(corner) + (1.0,)))).to_4d() for corner in obj.bound_box]

    # Check if all corners are in the camera's frustum
    return all(-1.0 <= corner.x / abs(corner.w) <= 1.0 and -1.0 <= corner.y / abs(corner.w) <= 1.0 and 0.0 <= corner.z / abs(corner.w) <= 1.0 for corner in bbox_corners)

def get_file_path():
    lastFolderName = os.path.basename(sys.argv[-1])
    fullSavePath = os.path.join(os.path.dirname(sys.argv[-1]), lastFolderName + ".png")
    return fullSavePath

def rotate_camera_y_to_zero(cam):
    counter =0
    while abs(cam.rotation_euler.y) > 0.01 and counter < 1000:  # 0.01 is a small threshold to avoid infinite loop due to precision
        counter += 1
        print(math.degrees(cam.rotation_euler.y))
        if cam.rotation_euler.y > 0:
            cam.rotation_euler.rotate_axis('Z', 0.01)
        else:
            cam.rotation_euler.rotate_axis('Z', -0.01)
        bpy.context.view_layer.update()  # update the scene


def generate_thumbnail():
    print("Generating thumbnail...")
    # Select the object in the scene

    obj = bpy.context.scene.objects[0]
    obj.select_set(True)

    # Get the bounding box corners
    bbox_corners = [obj.matrix_world @ Vector(corner) for corner in obj.bound_box]

    # Calculate the center of the bounding box
    bbox_center = sum(bbox_corners, Vector()) / len(bbox_corners)

    # Move the 3D cursor to the center of the bounding box
    bpy.context.scene.cursor.location = bbox_center

    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')  # Set the origin to the 3D cursor

    # Move the object to 0,0,0
    obj.location = (0, 0, 0)

    
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)

    # Create an empty object at the origin of the selected object
    bpy.ops.object.empty_add(location=obj.location)
    empty = bpy.context.object

    # Create a new camera
    bpy.ops.object.camera_add(location=obj.location)
    cam = bpy.context.object

    # Make the camera a child of the empty object
    cam.parent = empty

    # Get the camera
    cam = bpy.context.object

    # Get the dimensions of the object's bounding box
    dimensions = obj.dimensions

    # Get the dimensions of the object's bounding box along with their keys
    dimensions_with_keys = list(zip(['x', 'y', 'z'], obj.dimensions))

    # Calculate the camera position as half of each dimension
    camera_position_x = dimensions[0] / 2
    camera_position_y = dimensions[1] / -2
    camera_position_z = dimensions[2] / 2

    # Combine the calculated positions into a single list
    camera_position = [camera_position_x, camera_position_y, camera_position_z]

    # Move the camera to the calculated position
    cam.location = camera_position


    # Get the location of the object's origin
    object_origin = obj.location


    # Identify the key and value of the most elongated dimension
    most_elongated_dimension_key, most_elongated_dimension = max(dimensions_with_keys, key=lambda x: x[1])

    # Identify the key and value of the least elongated dimension
    least_elongated_dimension_key, least_elongated_dimension = min(dimensions_with_keys, key=lambda x: x[1])

    # Calculate the rotation factor as a fraction of the most elongated dimension, with a maximum of 96 degrees
    rotation_factor = min(most_elongated_dimension / max(dimensions), 1)

    # If the most elongated dimension is Z, use the least elongated dimension for rotation
    if most_elongated_dimension_key == 'z':
        rotation_factor = min(least_elongated_dimension / max(dimensions), 1)

    # Calculate the rotation angle in radians
    rotation_angle = rotation_factor * (96 * math.pi / 180)

    # Initialize rotation angles for all axes to 0
    rotation_angles = [0, 0, 0]
    
    # If the most elongated dimension is Z, rotate the object in Y if the least elongated dimension is X, and vice versa
    if most_elongated_dimension_key == 'z':
        print("most elongated dimension is z")
        if least_elongated_dimension_key == 'x':
            rotation_angles[1] = rotation_angle
        elif least_elongated_dimension_key == 'y':
            rotation_angles[0] = rotation_angle
    else:
        # Assign the calculated rotation angle to the z axis
        rotation_angles[2] = rotation_angle

    # Apply the rotations to the empty object
    empty.rotation_euler = rotation_angles

    rotate_camera_to_origin(cam, object_origin)

  

    # Move the camera to the object's origin
    cam.location = object_origin
 
    # Make the camera the active object
    bpy.context.view_layer.objects.active = cam

    # Unparent the camera while keeping its transformation
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')


    # Delete the empty while keeping the camera's transform
    # First, deselect all objectsCA
    bpy.ops.object.select_all(action='DESELECT')

    if most_elongated_dimension_key == 'z':
        rotate_camera_y_to_zero(cam)

    bpy.context.view_layer.objects.active = empty
    # Select the empty
    empty.select_set(True)

    # Delete the selected object
    bpy.ops.object.delete()

    # Move the camera forward along its local Z axis until the entire object is within its frustum
    counter = 0
    while not is_in_frustum(cam, obj) and counter < 10:
        cam.location += cam.matrix_world.to_quaternion() @ Vector((0.0, 0.0, 0.1))
        
    # Create a new sun light
    sun_light_data = bpy.data.lights.new(name="SunLight", type='SUN')

    # Create a new object with the sun light data
    sun_light_object = bpy.data.objects.new(name="SunLight", object_data=sun_light_data)

    # Link the sun light object to the current collection
    bpy.context.collection.objects.link(sun_light_object)

    # Set the sun light's rotation to match the camera's
    sun_light_object.rotation_euler = cam.rotation_euler
    
    bpy.context.scene.camera = cam

    # Set the output path
    bpy.context.scene.render.filepath = get_file_path()
    print("Ahora deberia renderizar")
    # Render the image
    bpy.ops.render.render(write_still = True)
    