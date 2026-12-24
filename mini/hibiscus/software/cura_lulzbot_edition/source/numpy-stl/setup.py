#!/usr/bin/env python

import sys
from distutils.core import setup

# this affects the names of all the directories we do stuff with
sys.path.insert(0, './')

# To prevent importing about and thereby breaking the coverage info we use this exec hack
about = {}
with open('stl/__about__.py') as fp:
    exec(fp.read(), about)

setup_kwargs = {}
if sys.version_info.major != 3 or sys.platform.lower() != 'win32':
    try:
        import numpy
        from Cython import Build

        setup_kwargs['ext_modules'] = Build.cythonize('stl/_speedups.pyx')
        setup_kwargs['include_dirs'] = numpy.get_include()

    except ImportError:
        print('WARNING', file=sys.stderr)
        print('Cython and Numpy is required for building extension.',file=sys.stderr)
        print('Falling back to pure Python implementation.', file=sys.stderr)

setup(
    name=about['__package_name__'],
    version=about['__version__'],
    author=about['__author__'],
    author_email=about['__author_email__'],
    description=about['__description__'],
    url=about['__url__'],
    license='BSD',
    packages=['stl','python_utils'],
    classifiers=['License :: OSI Approved :: BSD License'],
    **setup_kwargs
)
