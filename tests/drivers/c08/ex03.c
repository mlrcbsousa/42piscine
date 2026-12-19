#include "../driver.h"

#include "ft_point.h"

/* the main given with the exercise */
void	set_point(t_point *point)
{
	point->x = 42;
	point->y = 21;
}

int	main(void)
{
	t_point	point;

	set_point(&point);
	printf("x %d, y %d\n", point.x, point.y);
	return (0);
}
