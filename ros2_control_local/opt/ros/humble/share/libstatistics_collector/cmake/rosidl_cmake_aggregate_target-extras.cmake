# generated from rosidl_cmake/cmake/rosidl_cmake_aggregate_target-extras.cmake.in

# Create a convenience aggregate target libstatistics_collector::libstatistics_collector
# that links all generated interface targets, so downstream packages can use
# a single modern CMake target name instead of ${libstatistics_collector_TARGETS}.
if(libstatistics_collector_TARGETS AND NOT TARGET libstatistics_collector::libstatistics_collector)
  add_library(libstatistics_collector::libstatistics_collector INTERFACE IMPORTED)
  set_target_properties(libstatistics_collector::libstatistics_collector PROPERTIES
    INTERFACE_LINK_LIBRARIES "${libstatistics_collector_TARGETS}")
endif()
