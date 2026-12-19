#include "../driver.h"

void	ft_div_mod(int a, int b, int *div, int *mod);

int	main(int argc, char **argv)
{
	INPUTS("42", "5", "-7", "2", "10", "10");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		int	a = atoi(in[i]), b = atoi(in[i + 1]), d, m;

		if (!b)
		{
			printf("%d / 0 skipped\n", a);
			continue ;
		}
		ft_div_mod(a, b, &d, &m);
		printf("%d, %d -> div %d, mod %d (%s)\n", a, b, d, m, verdict(d == a / b && m == a % b));
	}
	return (0);
}
