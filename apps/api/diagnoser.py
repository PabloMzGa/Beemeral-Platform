import bpy
import bmesh
import math
import mathutils

from collections import defaultdict
from collections import Counter

from math import isclose
import json
import os
os.environ['LIBGL_ALWAYS_SOFTWARE'] = '1' #ESTO ES NECESARIO PARA RENDERIZAR EN UN SERVIDOR SIN GPU. HAY QUE QUITARLO SI USAMOS ALGO CON GPU
import sys
import json
from mathutils import Vector
import math



#Variables
trisCounter = 0
geometryVertexCounter = 0
uvVertexCounter = 0
splitVertexCounter = 0

#Métodos#
#Comprueba si hay Ngones
def CountNgons(obj):
    
    # Go to object mode so that we can select
    bpy.ops.object.mode_set(mode = 'OBJECT')
    ngonCounter = 0
    for p in obj.data.polygons:
        if(len(p.vertices) > 4):
            ngon = True
            ngonCounter += 1
    return ngonCounter
#Trianguliza la malla
def TriangulateObject(obj):
    me = obj.data
    # Get a BMesh representation
    bm = bmesh.new()
    bm.from_mesh(me)

    bmesh.ops.triangulate(bm, faces=bm.faces[:])


    # Finish up, write the bmesh back to the mesh
    bm.to_mesh(me)
    bm.free()

#Devuelve cuantos triángulos tiene la malla.
def CountTriangles(obj):
    bpy.ops.object.mode_set(mode = 'OBJECT')
    counter = 0
    for p in obj.data.polygons:
        if(len(p.vertices) == 3):
            counter += 1
        elif(len(p.vertices)==4):
            counter += 2
    return counter

def CountUVsVertex(obj):
    # Store all UV vertex locations
    uv_coords = []
    for loop in obj.data.loops:
        uv_loc = obj.data.uv_layers.active.data[loop.index].uv
        uv_coords.append(tuple(map(lambda x: round(x,3), uv_loc[:])))

    #Keep only the unique ones and count them
    counter = len(set(uv_coords))
    

    return counter

def CountSplitVertex(obj):
    #obj = bpy.context.active_object
    obj.data.calc_normals_split()
    polygons = obj.data.polygons

    vertex_map = defaultdict(list)
    for poly in polygons:
        for v_ix, l_ix in zip(poly.vertices, poly.loop_indices):
            vertex_map[v_ix].append(l_ix)

    tempLoops = []
    tempVector = (0,0,0)
    splitCounter = 0
    for vertex_id in vertex_map:
        
        for loop in vertex_map[vertex_id]:
            tempVector = obj.data.loops[loop].normal
            #Convertir esto a string es una barbaridad pero no consigo usar los vectores
            tempLoops.append(str(tempVector))

        counter_object = Counter(tempLoops)
        keys = counter_object.keys()
        num_values = len(keys)
        splitCounter += num_values
        tempLoops = []
    return splitCounter

def GetObjectSizeMagnitude(obj):
    
    # Calculate the magnitude of the object's dimensions
    magnitude = math.sqrt(obj.dimensions[0]**2 + obj.dimensions[1]**2 + obj.dimensions[2]**2)
    return magnitude

def GetObjectTriDensity(obj):

    magnitude = GetObjectSizeMagnitude(obj)
    # Count the number of triangles in the object
    tri_count = CountTriangles(obj)

    # Divide the triangle count by the magnitude
    result = tri_count / magnitude
    return result

def GetObjectVertexDensity(obj):

    magnitude = GetObjectSizeMagnitude(obj)
    # Count the number of triangles in the object
    vert_count = len(obj.data.vertices)
    # Divide the triangle count by the magnitude
    result = vert_count / magnitude
    return result

def CheckOriginAtCenter(obj, margin=0.001):
    """
    Checks if the origin of the given object is in the middle of its x and y axis.
    Returns True if it is, and False otherwise.
    """
    """""
    # Check if the input is a valid object
    if not isinstance(obj, bpy.types.Object):
        return False

    # Check if the object has mesh data
    if obj.type != 'MESH':
        return False
    """
    # Get the local bounding box coordinates of the object
    bounding_box = obj.bound_box

    # Calculate the local center of the bounding box along X and Y axes
    local_center_x = (bounding_box[0][0] + bounding_box[6][0]) / 2
    local_center_y = (bounding_box[0][1] + bounding_box[6][1]) / 2

    # Get the world coordinates of the local center
    world_center = obj.matrix_world @ mathutils.Vector((local_center_x, local_center_y, 0))

    # Compare the world center coordinates with the object's origin
    if math.isclose(obj.location[0], world_center.x, abs_tol=margin) and math.isclose(obj.location[1], world_center.y, abs_tol=margin):
        return True
    else:
        return False      

def CheckOriginAtBotom(obj, margin):
    """
    Check if the origin of a given object is at the bottom of the z-axis with a given margin.

    :param obj: The object to check.
    :param margin: The margin to add to the bottom of the object's bounding box.
    :return: True if the origin is at the bottom of the z-axis, False otherwise.
    """
    # Get the z-coordinate of the origin
    z = obj.location[2]

    # Get the minimum z-coordinate of the object's bounding box and add the margin
    vertices = [obj.matrix_world @ mathutils.Vector(v) for v in obj.bound_box]
    min_z = min(v.z for v in vertices) + margin

    # Check if the z-coordinate is equal to or less than the minimum z-coordinate of the bounding box
    if z <= min_z:
        return True
    else:
        diff = z - min_z
        return False
  
def CheckMeshHaveSameName(obj):
    if(obj.name == obj.data.name):
        return True
    else:
        return False  

# Cuenta cuantas caras tienen las normales similares
def CountSimilarNormals(obj):
    # Ensure we're dealing with a mesh object
    if obj.type != 'MESH':
        print("Object is not a mesh")
        return

    # Create a bmesh from the object's mesh data
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.faces.ensure_lookup_table()

    counter = 0
    # Iterate over each face
    for face in bm.faces:
        # Iterate over the edges of the face
        for edge in face.edges:
            # Iterate over the faces linked to the edge (neighbors)
            for linked_face in edge.link_faces:
                # Skip if the linked face is the same as the current face
                if linked_face == face:
                    continue

                # Check if the normals are similar
                if isclose(face.normal.angle(linked_face.normal), 0, abs_tol=1.2 * (math.pi/180)):
                    counter += 1
                    
    return counter

# Cuanta cuantos vértices están duplicados
def CountDoubleVertices(obj):
    # Ensure we're dealing with a mesh object
    if obj.type != 'MESH':
        print("Object is not a mesh")
        return

    # Create a bmesh from the object's mesh data
    bm = bmesh.new()
    bm.from_mesh(obj.data)

    # Create a dictionary to count the occurrences of each vertex position
    vertex_counts = defaultdict(int)
    for vert in bm.verts:
        vertex_counts[tuple(vert.co)] += 1

    # Count the number of positions with more than one vertex
    double_vertices_count = sum(1 for count in vertex_counts.values() if count > 1)

    return double_vertices_count

# Cuenta cuantas caras están invertidas
def CountReversedFaces(obj):
    # Ensure we're dealing with a mesh object
    if obj.type != 'MESH':
        print("Object is not a mesh")
        return

    # Create a bmesh from the object's mesh data
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.faces.ensure_lookup_table()

    # Store the original normals
    original_normals = [face.normal.copy() for face in bm.faces]

    # Recalculate the normals to point outside
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    count = 0  # Initialize count
    reversed_faces = []  # List to store the reversed faces

    # Deselect all faces
    for face in bm.faces:
        face.select = False

    # Iterate over each face
    for i, face in enumerate(bm.faces):
        # If the normal has changed direction, the face was reversed
        if face.normal.dot(original_normals[i]) < 0:
            face.select = True  # Select the face
            reversed_faces.append(face)  # Store the reversed face
            count += 1

    # Flip the normals of the reversed faces back to their original direction
    bmesh.ops.reverse_faces(bm, faces=reversed_faces, flip_multires=True)

    # Update the original mesh with the new selection and normals
    bm.to_mesh(obj.data)
    obj.data.update()

    return count

# Diagnostica llamando a los métodos pertinentes y devuelve un json con los resultados
def Diagnose(obj):

    result = {
        "name": obj.name,
        "triangle_density_value": GetObjectTriDensity(obj),
        "unoptimized_faces_count" : CountSimilarNormals(obj),
        "double_vertices_count": CountDoubleVertices(obj),
        "vertex_density_value": GetObjectVertexDensity(obj),
        "ngon_count": CountNgons(obj),
        "reversed_faces_count": CountReversedFaces(obj),
        "vertex_count": len(obj.data.vertices),
        "split_normals_count": CountSplitVertex(obj),
        "uv_vertex_count": CountUVsVertex(obj),        
        "size_magnitude": round(GetObjectSizeMagnitude(obj), 2),
        "triangle_count": CountTriangles(obj),
        "face_count": len(obj.data.polygons),
    }

    return json.dumps(result)

##################################################

# Limpia la escena
def clear_scene():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()

# Devuelve la extensión del archivo
def get_file_extension(file_path):
    file_name = os.path.basename(file_path)
    last_dot_index = file_name.rfind('.')
    if last_dot_index != -1:
        extension = file_name[last_dot_index:]
        return extension
    else:
        return ''
    
# Importa el archivo según su extensión
def import_file(file_path):
    extension = get_file_extension(file_path) 
    if extension == '.fbx':
        bpy.ops.import_scene.fbx(filepath=file_path)
    elif extension == '.obj':
        bpy.ops.import_scene.obj(filepath=file_path)
    elif extension == '.gltf' or extension == '.glb':
        bpy.ops.import_scene.gltf(filepath=file_path)
    else:
        raise Exception(1) #Extension no soportada
       
    print("Archivo importado: " + file_path)
#Comprueba si hay un solo objeto en la escena.
#Returns:
    #int: 0 si hay un solo objeto, 1 si hay más de un objeto, 2 si no hay objetos.

# Comprueba si hay un sólo objeto
def check_one_object():
    print("Comprobando si hay un solo objeto en la escena...")
    count = len(bpy.data.objects)
    if count == 1:
        print("Hay un solo objeto en la escena")
        return 0
    elif count == 0:    
        print("No hay objetos en la escena")
        raise Exception(2)
    elif count > 1:
        print("Hay más de un objeto en la escena")
        raise Exception(3)
    

def get_file_path():
    return sys.argv[-1]
    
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

def get_file_path_render():
    lastFolderName = os.path.basename(sys.argv[-1]).rpartition('.')[0]
    fullSavePath = os.path.join(os.path.dirname(sys.argv[-1]), lastFolderName + ".png")
    return fullSavePath

def rotate_camera_y_to_zero(cam):
    counter =0
    while abs(cam.rotation_euler.y) > 0.01 and counter < 1000:  # 0.01 is a small threshold to avoid infinite loop due to precision
        counter += 1

        if cam.rotation_euler.y > 0:
            cam.rotation_euler.rotate_axis('Z', 0.01)
        else:
            cam.rotation_euler.rotate_axis('Z', -0.01)
        bpy.context.view_layer.update()  # update the scene


def generate_thumbnail():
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

    #Esta proporción viene dada por la proporción en el front. Si cambia el front, cambiará la proporción
    # Y= x * 0.716796875
    bpy.context.scene.render.resolution_x = 256
    bpy.context.scene.render.resolution_y = 256   

    # Set the render setting to transparent
    bpy.context.scene.render.film_transparent = True
    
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

    # Configure the render settings

    bpy.context.scene.render.image_settings.file_format = 'PNG'
    bpy.context.scene.render.engine = "BLENDER_EEVEE"
    # Set the output path
    bpy.context.scene.render.filepath = get_file_path_render()
    # Render the image

    bpy.ops.render.render(write_still = True)
    print("Imagen renderizada")
    

print("Diagnoser cargado")
clear_scene()
import_file(get_file_path())

check_one_object()
objects = bpy.data.objects
bpy.context.view_layer.objects.active = objects[0]
print("Objeto seleccionado: ", bpy.context.active_object)
print(Diagnose(objects[0]))



generate_thumbnail()




