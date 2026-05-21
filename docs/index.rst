Build with Poetry
=================

Build the documentation shown here with ``poetry install`` under
``build.jobs``. It's using Poetry to manage dependencies and Sphinx to build
the documentation.

----

pyproject.toml
--------------

.. literalinclude:: ../pyproject.toml
   :language: toml
   :linenos:

----

.readthedocs.yaml
-----------------

.. literalinclude:: ../.readthedocs.yaml
   :language: yaml
   :linenos:

----

Sphinx configuration file used to build this docs.

docs/conf.py
------------

.. literalinclude:: conf.py
   :language: python
   :linenos:

----

.. runblock:: pycon

   >>> # Build at
   >>> import datetime
   >>> datetime.datetime.utcnow()  # UTC