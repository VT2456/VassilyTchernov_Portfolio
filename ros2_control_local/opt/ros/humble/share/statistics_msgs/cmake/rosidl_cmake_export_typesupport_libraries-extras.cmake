# generated from
# rosidl_cmake/cmake/template/rosidl_cmake_export_typesupport_libraries.cmake.in

set(_exported_typesupport_libraries
  "__rosidl_typesupport_fastrtps_c:statistics_msgs__rosidl_typesupport_fastrtps_c;__rosidl_typesupport_fastrtps_cpp:statistics_msgs__rosidl_typesupport_fastrtps_cpp")

# populate statistics_msgs_LIBRARIES_<suffix>
if(NOT _exported_typesupport_libraries STREQUAL "")
  # loop over typesupport libraries
  foreach(_tuple ${_exported_typesupport_libraries})
    string(REPLACE ":" ";" _tuple "${_tuple}")
    list(GET _tuple 0 _suffix)
    list(GET _tuple 1 _library)

    if(NOT IS_ABSOLUTE "${_library}")
      # search for library target relative to this CMake file
      unset(_statistics_msgs_exported_typesupport_library)
      unset(_statistics_msgs_exported_typesupport_library CACHE)
      find_library(
        _statistics_msgs_exported_typesupport_library NAMES "${_library}"
        PATHS "${statistics_msgs_DIR}/../../../lib"
        NO_DEFAULT_PATH NO_CMAKE_FIND_ROOT_PATH
      )

      if(NOT _statistics_msgs_exported_typesupport_library)
        # the library wasn't found
        message(FATAL_ERROR
          "Package 'statistics_msgs' exports the typesupport library '${_library}' which couldn't be found")
      elseif(NOT IS_ABSOLUTE "${_statistics_msgs_exported_typesupport_library}")
        # the found library must be an absolute path
        message(FATAL_ERROR
          "Package 'statistics_msgs' found the typesupport library '${_library}' at '${_statistics_msgs_exported_typesupport_library}' "
          "which is not an absolute path")
      elseif(NOT EXISTS "${_statistics_msgs_exported_typesupport_library}")
        # the found library must exist
        message(FATAL_ERROR
          "Package 'statistics_msgs' found the typesupport library '${_statistics_msgs_exported_typesupport_library}' which doesn't exist")
      else()
        list(APPEND statistics_msgs_LIBRARIES${_suffix} ${_cfg} "${_statistics_msgs_exported_typesupport_library}")
      endif()

      unset(_statistics_msgs_exported_typesupport_library)
      unset(_statistics_msgs_exported_typesupport_library CACHE)

    else()
      if(NOT EXISTS "${_library}")
        # the found library must exist
        message(WARNING "Package 'statistics_msgs' exports the typesupport library '${_library}' which doesn't exist")
      else()
        list(APPEND statistics_msgs_LIBRARIES${_suffix} "${_library}")
      endif()
    endif()
  endforeach()
endif()
