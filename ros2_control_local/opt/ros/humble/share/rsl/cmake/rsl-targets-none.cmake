#----------------------------------------------------------------
# Generated CMake target import file for configuration "None".
#----------------------------------------------------------------

# Commands may need to know the format version.
set(CMAKE_IMPORT_FILE_VERSION 1)

# Import target "rsl::rsl" for configuration "None"
set_property(TARGET rsl::rsl APPEND PROPERTY IMPORTED_CONFIGURATIONS NONE)
set_target_properties(rsl::rsl PROPERTIES
  IMPORTED_LOCATION_NONE "${_IMPORT_PREFIX}/lib/librsl.so"
  IMPORTED_SONAME_NONE "librsl.so"
  )

list(APPEND _IMPORT_CHECK_TARGETS rsl::rsl )
list(APPEND _IMPORT_CHECK_FILES_FOR_rsl::rsl "${_IMPORT_PREFIX}/lib/librsl.so" )

# Commands beyond this point should not need to know the version.
set(CMAKE_IMPORT_FILE_VERSION)
